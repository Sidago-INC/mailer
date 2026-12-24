package updater

import (
	"runtime"
	"testing"
)

// skipOnWindows skips tests whose fixtures are Unix absolute paths such as
// /usr/local/bin/upgrade, which Windows does not treat as absolute.
func skipOnWindows(t *testing.T) {
	t.Helper()
	if runtime.GOOS == "windows" {
		t.Skip("fixtures use Unix absolute paths")
	}
}
