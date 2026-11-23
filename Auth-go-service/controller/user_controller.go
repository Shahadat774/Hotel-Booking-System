package controller

import (
	"Auth-go-service/service"
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
	"time"
)

type UserController struct {
	service *service.UserService
}

func NewUserController(s *service.UserService) *UserController {
	return &UserController{service: s}
}

func (c *UserController) Register(w http.ResponseWriter, r *http.Request) {
	// 1. Read JSON body
	var body struct {
		Name     string `json:"name"`
		Email    string `json:"email"`
		Password string `json:"password"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		sendJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid json"})
		return
	}

	// 2. Simple validation
	if body.Name == "" || !strings.Contains(body.Email, "@") || len(body.Password) < 6 {
		sendJSON(w, http.StatusBadRequest, map[string]string{"error": "name, valid email, and 6+ char password required"})
		return
	}

	// 3. Call service
	user, err := c.service.Register(body.Name, body.Email, body.Password)
	if err != nil {
		sendJSON(w, http.StatusBadRequest, map[string]string{"error": err.Error()})
		return
	}

	sendJSON(w, http.StatusCreated, user)
}

func (c *UserController) Login(w http.ResponseWriter, r *http.Request) {
	var body struct {
		Email    string `json:"email"`
		Password string `json:"password"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		sendJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid json"})
		return
	}

	if body.Email == "" || body.Password == "" {
		sendJSON(w, http.StatusBadRequest, map[string]string{"error": "email and password required"})
		return
	}

	token, user, err := c.service.Login(body.Email, body.Password)
	if err != nil {
		sendJSON(w, http.StatusUnauthorized, map[string]string{"error": err.Error()})
		return
	}

	// Set HttpOnly Cookie
	http.SetCookie(w, &http.Cookie{
		Name:     "token",
		Value:    token,
		Path:     "/",
		Expires:  time.Now().Add(24 * time.Hour),
		HttpOnly: true, // Prevents JavaScript from reading the cookie
	})

	sendJSON(w, http.StatusOK, map[string]any{
		"message": "logged in!",
		"user":    user,
	})
}

func (c *UserController) Profile(w http.ResponseWriter, r *http.Request) {
	// Read the user ID set by middleware/auth.go
	idStr := r.Header.Get("X-User-ID")
	id, _ := strconv.Atoi(idStr)

	user, err := c.service.GetUserByID(uint(id))
	if err != nil {
		sendJSON(w, http.StatusNotFound, map[string]string{"error": "user not found"})
		return
	}

	sendJSON(w, http.StatusOK, user)
}

func (c *UserController) Logout(w http.ResponseWriter, r *http.Request) {
	// Overwrite cookie with an expired date to delete it
	http.SetCookie(w, &http.Cookie{
		Name:     "token",
		Value:    "",
		Path:     "/",
		Expires:  time.Unix(0, 0),
		HttpOnly: true,
	})

	sendJSON(w, http.StatusOK, map[string]string{"message": "logged out"})
}

// Helper function to send JSON responses cleanly
func sendJSON(w http.ResponseWriter, status int, data any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}
