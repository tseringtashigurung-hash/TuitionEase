from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.contrib.auth.models import User

from .models import Profile


class ProfileInline(admin.StackedInline):
    model = Profile
    can_delete = False


class TuitionEaseUserAdmin(UserAdmin):
    inlines = [ProfileInline]
    list_display = ("username", "email", "first_name", "get_role", "is_staff", "date_joined")

    @admin.display(description="Role")
    def get_role(self, obj):
        return getattr(getattr(obj, "profile", None), "role", "-")


admin.site.unregister(User)
admin.site.register(User, TuitionEaseUserAdmin)
