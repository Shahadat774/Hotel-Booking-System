package utils

import (
	"log"
	"net/http"
	"net/http/httputil"
	"net/url"
)

// NewReverseProxy creates a handler that forwards requests to a target service URL
func NewReverseProxy(targetURL string) http.HandlerFunc {
	target, err := url.Parse(targetURL)
	if err != nil {
		log.Fatal("Invalid proxy target URL:", err)
	}

	proxy := httputil.NewSingleHostReverseProxy(target)

	return func(w http.ResponseWriter, r *http.Request) {
		// Update the Host header so the target server accepts the request
		r.Host = target.Host
		proxy.ServeHTTP(w, r)
	}
}
