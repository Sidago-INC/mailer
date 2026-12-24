package toolmigrate

import (
	"log"

	"michaelmail/internal/config"
	source "michaelmail/internal/pkg/outreachsource"
	"michaelmail/internal/pkg/outreachsource/apollo"
	"michaelmail/internal/pkg/outreachsource/instantly"
	"michaelmail/internal/pkg/outreachsource/lemlist"
	"michaelmail/internal/pkg/outreachsource/mailshake"
	"michaelmail/internal/pkg/outreachsource/quickmail"
	"michaelmail/internal/pkg/outreachsource/replyio"
	"michaelmail/internal/pkg/outreachsource/saleshandy"
	"michaelmail/internal/pkg/outreachsource/smartlead"
	"michaelmail/internal/pkg/outreachsource/snovio"
	"michaelmail/internal/pkg/outreachsource/woodpecker"
)

// Registry is every tool this instance migrates from, in the picker's order.
func Registry() *source.Registry {
	sl := smartlead.New()
	// Dev only: the sandbox plays Smartlead, so a migration runs with no Smartlead account.
	if u := config.MailvendorSandboxURL(); u != "" {
		log.Printf("tool migrations: Smartlead uses the sandbox mock at %s/smartlead", u)
		sl = smartlead.NewWithBaseURL(u + "/smartlead")
	}
	return source.NewRegistry(
		sl,
		instantly.New(),
		lemlist.New(),
		replyio.New(),
		woodpecker.New(),
		mailshake.New(),
		saleshandy.New(),
		snovio.New(),
		apollo.New(),
		quickmail.New(),
	)
}
