package cipher

import (
	"context"

	"github.com/google/uuid"
	"golang.org/x/sync/singleflight"
	"michaelmail/internal/infrastructure/cache"
	"michaelmail/internal/infrastructure/encryptedkeys"
	"michaelmail/internal/infrastructure/kms"
)

type CipherService interface {
	Cipher(ctx context.Context, orgID uuid.UUID) (*Cipher, error)
}

type cipherService struct {
	encryptedKeys encryptedkeys.Store
	cache         *cache.Cache
	kms           kms.Provider
	memory        *memoryKeys
	flight        singleflight.Group
}

func NewService(kms kms.Provider, cache *cache.Cache, encryptedKeys encryptedkeys.Store) CipherService {
	return &cipherService{
		kms:           kms,
		cache:         cache,
		encryptedKeys: encryptedKeys,
		memory:        newMemoryKeys(),
	}
}
