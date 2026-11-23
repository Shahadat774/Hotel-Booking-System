package middleware

import (
	"fmt"
	"net/http"
	"github.com/golang-jwt/jwt/v5"
	//"://github.com"
)

func CheckAuth(jwtSecret string, next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		// 1. Read the cookie named "token"
		cookie, err := r.Cookie("token")
		if err != nil {
			http.Error(w, `{"error":"please login first"}`, http.StatusUnauthorized)
			return
		}

		// 2. Verify the JWT token
		token, err := jwt.Parse(cookie.Value, func(t *jwt.Token) (any, error) {
			return []byte(jwtSecret), nil
		})
		if err != nil || !token.Valid {
			http.Error(w, `{"error":"invalid token"}`, http.StatusUnauthorized)
			return
		}

		// 3. Extract user_id and pass it to the controller
		claims := token.Claims.(jwt.MapClaims)
		userID := fmt.Sprintf("%v", claims["user_id"])
		r.Header.Set("X-User-ID", userID)

		next(w, r)
	}
}
