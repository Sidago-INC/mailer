package handler

import (
	"net/http"

	"github.com/gin-gonic/gin"
	protob "google.golang.org/protobuf/proto"
	"michaelmail/internal/errx"
	"michaelmail/internal/tasks/proto"
)

func (h *Handler) HandleUserEmailTask(c *gin.Context) {
	rawData, err := c.GetRawData()
	if err != nil {
		errx.Handle(c, errx.ErrInvalid)
		return
	}

	var taskPayload proto.ProcessTask

	if err := protob.Unmarshal(rawData, &taskPayload); err != nil {
		errx.Handle(c, errx.ErrInvalid)
		return
	}

	if err := h.TasksService.HandleUserEmailTask(&taskPayload); err != nil {
		errx.Handle(c, err)
		return
	}

	c.Status(http.StatusNoContent)
}
