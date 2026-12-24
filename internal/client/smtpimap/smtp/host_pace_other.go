//go:build !windows

package smtp

// osDroppedConnection has no platform-specific reset codes beyond the portable syscall ones.
func osDroppedConnection(error) bool { return false }
