package router

import (
	"Auth-go-service/config"
	"Auth-go-service/controller"
	"Auth-go-service/middleware"
	"Auth-go-service/utils"
	"net/http"
	"time"
)

func SetupRouter(cfg config.Config, userCtrl *controller.UserController) http.Handler {
	mux := http.NewServeMux()
	limiter := utils.NewRateLimiter(5, time.Minute)
	// Public Routes
	mux.HandleFunc("POST /register", userCtrl.Register)
	mux.HandleFunc("POST /login", userCtrl.Login)
	mux.HandleFunc("POST /logout", userCtrl.Logout)

	// Protected Route (wrapped with CheckAuth middleware)
	mux.HandleFunc("GET /profile", middleware.CheckAuth(cfg.JWTSecret, userCtrl.Profile))
	orderProxy := utils.NewReverseProxy("https://fakestoreapi.com")
	mux.HandleFunc("/products/", middleware.CheckAuth(cfg.JWTSecret, orderProxy))
	// Wrap all routes with CORS and Logger
	handler := limiter.Middleware(mux)
	handler = middleware.CORS(cfg.FrontendURL, handler)
	handler = middleware.Logger(handler)

	return handler
}
