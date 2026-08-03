// SPDX-License-Identifier: Apache-2.0
package project

import (
	"encoding/json"
	"net/http"

	"github.com/shahrokni/glide-cinematic/engine/internal/igc"
)

type Handler struct{}

func NewProjectHandler() *Handler {
	return &Handler{}
}

type createProjectRequest struct {
	Title string `json:"title"`
	Desc  string `json:"desc"`
	IGC   string `json:"igc"`
}

func (h *Handler) Create(w http.ResponseWriter, r *http.Request) {
	var req createProjectRequest

	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid request body", http.StatusBadRequest)
		return
	}

	if parsedIGC, err := igc.Parse(req.IGC); err != nil {
		http.Error(w, "IGC file could not be parsed", http.StatusBadRequest)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)

	if err := json.NewEncoder(w).Encode(map[string]any{
		"message": "project created",
		"project": req,
	}); err != nil {
		http.Error(w, "failed to encode response", http.StatusInternalServerError)
	}
}
