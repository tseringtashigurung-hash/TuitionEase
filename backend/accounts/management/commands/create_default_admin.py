from django.contrib.auth.models import User
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = "Create (or reset) the default admin user: admin / admin123"

    def handle(self, *args, **options):
        user, created = User.objects.get_or_create(username="admin", defaults={"email": "admin@tuitionease.local"})
        user.is_staff = True
        user.is_superuser = True
        user.set_password("admin123")
        user.save()
        self.stdout.write(self.style.SUCCESS(f"Admin {'created' if created else 'updated'}: admin / admin123"))
