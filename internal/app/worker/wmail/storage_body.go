package wmail

import (
	"bytes"
	"context"
	"errors"

	"github.com/google/uuid"
	"michaelmail/internal/config"
	"michaelmail/internal/pkg/emsg"
)

func (c *WMail) StoreBody(ctx context.Context, emailMessageID uuid.UUID, data *emsg.EmailBlob) error {
	if c.Storage == nil {
		return errors.New("mailbox body storage unavailable")
	}
	bytedata, err := data.EncodeBinary()
	if err != nil {
		return err
	}

	key := config.StorageEndpointEmailBody(c.UserID, c.ID, emailMessageID)

	return c.Storage.Put(ctx, key, bytes.NewReader(bytedata), "")
}
