package config

import (
	"runtime"
	"testing"
)

// skipOnWindows skips a test that checks POSIX file permission bits, which
// Windows does not store.
func skipOnWindows(t *testing.T) {
	t.Helper()
	if runtime.GOOS == "windows" {
		t.Skip("Windows does not store POSIX file permission bits")
	}
}
