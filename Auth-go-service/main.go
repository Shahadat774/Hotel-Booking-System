package main

import (
	"Auth-go-service/config"
	"Auth-go-service/controller"
	"Auth-go-service/repository"
	"Auth-go-service/route"
	"Auth-go-service/service"
	"log"
	"net/http"
)

func main() {
	// 1. Load .env and connect to PostgreSQL
	cfg := config.LoadConfig()
	db := config.ConnectDB(cfg.DBURL)

	// 2. Automatically create the "users" table in PostgreSQL
	db.AutoMigrate(&repository.User{})

	// 3. Connect all layers
	userRepo := repository.NewUserRepository(db)
	userService := service.NewUserService(userRepo, cfg.JWTSecret)
	userController := controller.NewUserController(userService)

	// 4. Setup routes
	appRouter := router.SetupRouter(cfg, userController)

	// 5. Start server
	log.Println("Server started on http://localhost:" + cfg.Port)
	log.Fatal(http.ListenAndServe(":"+cfg.Port, appRouter))
}
