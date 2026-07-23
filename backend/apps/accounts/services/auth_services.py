from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken


class AuthService:
    @staticmethod
    def login(username: str, password: str):
        """
        Autentica al usuario y genera los tokens JWT.
        """

        user = authenticate(
            username=username,
            password=password,
        )

        if user is None:
            return None

        refresh = RefreshToken.for_user(user)

        return {
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "first_name": user.first_name,
                "last_name": user.last_name,
            },
        }
