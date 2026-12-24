//go:build windows

package smtp

import (
	"errors"
	"syscall"
)

// osDroppedConnection recognises the Winsock resets a server-side close produces on Windows.
// syscall.ECONNRESET is not the Winsock error there, so the portable check misses them.
func osDroppedConnection(err error) bool {
	return errors.Is(err, syscall.WSAECONNRESET) || errors.Is(err, syscall.WSAECONNABORTED)
}
