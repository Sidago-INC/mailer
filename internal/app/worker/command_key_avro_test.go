//go:build kafka

package worker

import (
	"testing"

	"michaelmail/internal/infrastructure/codec"
)

func TestAvroCommandKeysGroupLegacySendKeysWithMailboxMutations(t *testing.T) {
	c, err := codec.NewAvro("mock://command-key", "", "")
	if err != nil {
		t.Fatal(err)
	}
	checkCommandKeys(t, &WorkerService{Codec: c})
}
