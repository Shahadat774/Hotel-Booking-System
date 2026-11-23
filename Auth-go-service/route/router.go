package router

import (
	"Auth-go-service/config"
	"Auth-go-service/controller"
	"Auth-go-service/middleware"
	"net/http"
)

func SetupRouter(cfg config.Config, userCtrl *controller.UserController) http.Handler {
	mux := http.NewServeMux()

	// Public Routes
	mux.HandleFunc("POST /register", userCtrl.Register)
	mux.HandleFunc("POST /login", userCtrl.Login)
	mux.HandleFunc("POST /logout", userCtrl.Logout)

	// Protected Route (wrapped with CheckAuth middleware)
	mux.HandleFunc("GET /profile", middleware.CheckAuth(cfg.JWTSecret, userCtrl.Profile))

	// Wrap all routes with CORS and Logger
	handler := middleware.CORS(cfg.FrontendURL, mux)
	handler = middleware.Logger(handler)

	return handler
}
