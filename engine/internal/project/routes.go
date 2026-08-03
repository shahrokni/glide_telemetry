// SPDX-License-Identifier: Apache-2.0
package project

import "net/http"

func RegisterRoutes(router *http.ServeMux) {
	handler := NewProjectHandler()
	router.HandleFunc("POST /api/v1/projects", handler.Create)
}
