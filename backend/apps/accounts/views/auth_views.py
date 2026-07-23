from drf_spectacular.utils import (
    OpenApiExample,
    OpenApiResponse,
    extend_schema,
)
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.serializers.auth_serializers import (
    LoginSerializer,
    UserSerializer,
)
from apps.accounts.services.auth_services import AuthService


@extend_schema(
    auth=[],
    tags=["Autenticación"],
    summary="Iniciar sesión",
    description="Autentica un usuario y devuelve los tokens JWT.",
    request=LoginSerializer,
    responses={
        200: OpenApiResponse(description="Inicio de sesión exitoso."),
        401: OpenApiResponse(description="Credenciales inválidas."),
    },
    examples=[
        OpenApiExample(
            "Ejemplo Login",
            value={
                "username": "admin",
                "password": "12345678",
            },
            request_only=True,
        ),
    ],
)
class LoginView(APIView):
    """
    Endpoint para iniciar sesión.
    """

    permission_classes = [AllowAny]

    def post(self, request):

        serializer = LoginSerializer(data=request.data)

        serializer.is_valid(raise_exception=True)

        data = AuthService.login(
            username=serializer.validated_data["username"],
            password=serializer.validated_data["password"],
        )

        if data is None:
            return Response(
                {
                    "success": False,
                    "message": "Usuario o contraseña incorrectos.",
                    "data": None,
                },
                status=status.HTTP_401_UNAUTHORIZED,
            )

        return Response(
            {
                "success": True,
                "message": "Inicio de sesión exitoso.",
                "data": data,
            },
            status=status.HTTP_200_OK,
        )


@extend_schema(
    tags=["Autenticación"],
    summary="Usuario autenticado",
    description="Devuelve la información del usuario autenticado.",
    responses={
        200: UserSerializer,
    },
)
class MeView(APIView):
    def get(self, request):

        serializer = UserSerializer(request.user)

        return Response(
            {
                "success": True,
                "message": "Usuario autenticado.",
                "data": serializer.data,
            }
        )
