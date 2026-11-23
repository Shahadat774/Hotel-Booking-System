package config

import (
	"log"
	"os"
	"github.com/joho/godotenv"
	//"://github.com"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

type Config struct {
	Port        string
	DBURL       string
	JWTSecret   string
	FrontendURL string
}

func LoadConfig() Config {
	_ = godotenv.Load()

	return Config{
		Port:        os.Getenv("PORT"),
		DBURL:       os.Getenv("DB_URL"),
		JWTSecret:   os.Getenv("JWT_SECRET"),
		FrontendURL: os.Getenv("FRONTEND_URL"),
	}
}

func ConnectDB(dbURL string) *gorm.DB {
	db, err := gorm.Open(postgres.Open(dbURL), &gorm.Config{})
	if err != nil {
		log.Fatal("Could not connect to database:", err)
	}

	log.Println("Database connected!")
	return db
}
