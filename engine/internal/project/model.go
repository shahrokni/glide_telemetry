package project

import "time"

type Glider string

const (
	GliderASK13  Glider = "ASK13"
	GliderASK21B Glider = "ASK21B"
	GliderK8     Glider = "K8"
	GliderLS10ST Glider = "LS10st"
)

type Project struct {
	ID          string
	Title       string
	Description string
	IGCPilot    string
	Pilot       string

	Glider   Glider
	GliderID string // e.g. D-ECLH

	IGC string

	StartAt time.Time
	EndAt   time.Time
}
