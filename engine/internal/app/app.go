// SPDX-License-Identifier: Apache-2.0

package app

import (
	"context"
	"errors"
	"fmt"
	"log/slog"
	"net/http"
	"time"

	"github.com/shahrokni/glide-cinematic/engine/internal/project"
)

type App struct {
	server *http.Server
}

func New() (*App, error) {
	router := http.NewServeMux()

	// Feature handlers and routes will be connected here later.
	router.HandleFunc("GET /health", func(w http.ResponseWriter, _ *http.Request) {
		w.WriteHeader(http.StatusOK)

		if _, err := w.Write([]byte("OK")); err != nil {
			slog.Error("failed to write health response", "error", err)
		}
	})

	project.RegisterRoutes(router)

	server := &http.Server{
		Addr:              ":8080",
		Handler:           router,
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       15 * time.Second,
		WriteTimeout:      15 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	return &App{
		server: server,
	}, nil
}

func (a *App) Run(ctx context.Context) error {
	serverError := make(chan error, 1)

	go func() {
		slog.Info("HTTP server started", "address", a.server.Addr)

		err := a.server.ListenAndServe()
		if err != nil && !errors.Is(err, http.ErrServerClosed) {
			serverError <- fmt.Errorf("run HTTP server: %w", err)
		}
	}()

	select {
	case err := <-serverError:
		return err

	case <-ctx.Done():
		slog.Info("shutdown signal received")
	}

	shutdownCtx, cancel := context.WithTimeout(
		context.Background(),
		10*time.Second,
	)
	defer cancel()

	if err := a.server.Shutdown(shutdownCtx); err != nil {
		return fmt.Errorf("shut down HTTP server: %w", err)
	}

	slog.Info("HTTP server stopped")

	return nil
}
