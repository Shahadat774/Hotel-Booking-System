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
	HotelProxy := utils.NewReverseProxy("http://localhost:3001")
	BookingProxy := utils.NewReverseProxy("http://localhost:4000")
	ReviewProxy := utils.NewReverseProxy("http://localhost:4001")
	mux.HandleFunc("/hotel/", middleware.CheckAuth(cfg.JWTSecret, HotelProxy))
	mux.HandleFunc("/book/", middleware.CheckAuth(cfg.JWTSecret, BookingProxy))
	mux.HandleFunc("/review/", middleware.CheckAuth(cfg.JWTSecret, ReviewProxy))
	// Wrap all routes with CORS and Logger
	handler := limiter.Middleware(mux)
	handler = middleware.CORS(cfg.FrontendURL, handler)
	handler = middleware.Logger(handler)

	return handler
}
