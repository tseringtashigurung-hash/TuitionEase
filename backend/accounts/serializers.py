import re

from django.contrib.auth.models import User
from rest_framework import serializers

from .models import Profile


def user_payload(user):
    profile = getattr(user, "profile", None)
    return {
        "id": user.id,
        "fullName": user.first_name or user.get_username(),
        "email": user.email,
        "username": user.get_username(),
        "role": profile.role if profile else ("admin" if user.is_staff else "student"),
        "isStaff": user.is_staff,
        "dateJoined": user.date_joined.isoformat(),
    }


class SignupSerializer(serializers.Serializer):
    fullName = serializers.CharField(min_length=2, max_length=150)
    email = serializers.EmailField()
    role = serializers.ChoiceField(choices=["student", "tutor"])
    password = serializers.CharField(write_only=True, min_length=8)

    def validate_email(self, value):
        value = value.lower()
        if User.objects.filter(username__iexact=value).exists() or User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError("An account with this email already exists")
        return value

    def validate_password(self, value):
        if not re.search(r"[A-Z]", value):
            raise serializers.ValidationError("Add an uppercase letter")
        if not re.search(r"[0-9]", value):
            raise serializers.ValidationError("Add a number")
        return value

    def create(self, data):
        user = User.objects.create_user(
            username=data["email"], email=data["email"], password=data["password"], first_name=data["fullName"].strip()
        )
        Profile.objects.create(user=user, role=data["role"])
        return user
