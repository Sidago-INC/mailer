//go:build windows

package sendingdomain

import (
	"errors"
	"syscall"
)

// isConnectionRefused reports a refused connect. Winsock returns WSAECONNREFUSED,
// which syscall.ECONNREFUSED does not match on Windows.
func isConnectionRefused(err error) bool {
	return errors.Is(err, syscall.ECONNREFUSED) || errors.Is(err, wsaConnRefused)
}

// wsaConnRefused is WSAECONNREFUSED (10061). Go's syscall package does not define it.
const wsaConnRefused = syscall.Errno(10061)
