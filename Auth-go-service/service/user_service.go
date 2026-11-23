package service

import (
	"Auth-go-service/repository"
	"errors"
	"time"
	"github.com/golang-jwt/jwt/v5"
	//"://github.com"
	"golang.org/x/crypto/bcrypt"
)

type UserService struct {
	repo      *repository.UserRepository
	jwtSecret string
}

func NewUserService(repo *repository.UserRepository, secret string) *UserService {
	return &UserService{
		repo:      repo,
		jwtSecret: secret,
	}
}

func (s *UserService) Register(name, email, password string) (*repository.User, error) {
	// 1. Encrypt the password
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(password), 10)
	if err != nil {
		return nil, err
	}

	// 2. Create user struct
	user := &repository.User{
		Name:     name,
		Email:    email,
		Password: string(hashedPassword),
	}

	// 3. Save to PostgreSQL
	err = s.repo.CreateUser(user)
	if err != nil {
		return nil, errors.New("email already exists")
	}

	return user, nil
}

func (s *UserService) Login(email, password string) (string, *repository.User, error) {
	// 1. Find user by email
	user, err := s.repo.FindByEmail(email)
	if err != nil {
		return "", nil, errors.New("wrong email or password")
	}

	// 2. Compare password with hashed password
	err = bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(password))
	if err != nil {
		return "", nil, errors.New("wrong email or password")
	}

	// 3. Create JWT token valid for 24 hours
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"user_id": user.ID,
		"exp":     time.Now().Add(24 * time.Hour).Unix(),
	})

	tokenString, err := token.SignedString([]byte(s.jwtSecret))
	if err != nil {
		return "", nil, err
	}

	return tokenString, user, nil
}

func (s *UserService) GetUserByID(id uint) (*repository.User, error) {
	return s.repo.FindByID(id)
}
