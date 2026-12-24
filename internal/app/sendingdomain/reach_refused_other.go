//go:build !windows

package sendingdomain

import (
	"errors"
	"syscall"
)

// isConnectionRefused reports a refused connect.
func isConnectionRefused(err error) bool {
	return errors.Is(err, syscall.ECONNREFUSED)
}
