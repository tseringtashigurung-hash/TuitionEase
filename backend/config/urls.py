from django.contrib import admin
from django.urls import include, path

admin.site.site_header = "TuitionEase Admin"
admin.site.site_title = "TuitionEase Admin"

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/", include("accounts.urls")),
]
