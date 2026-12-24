package nodeagent

import (
	"runtime"
	"testing"
)

// skipOffLinux skips a test that reads Linux /proc and cgroup files. Those
// files do not exist on other platforms, so the test has nothing to measure.
func skipOffLinux(t *testing.T) {
	t.Helper()
	if runtime.GOOS != "linux" {
		t.Skip("reads Linux /proc and cgroup files")
	}
}
