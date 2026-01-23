NVM := . ~/.nvm/nvm.sh
NODE_VERSION := 22.10.0
NODE_CMD := $(NVM) && nvm install $(NODE_VERSION) &&

NODE_WRAPPER = bunx
NODE_BINARY = hardhat

.PHONY: build test coverage

####################################################################################################
# DEVELOPMENT
####################################################################################################

node:
	@$(NODE_CMD) $(NODE_WRAPPER) $(NODE_BINARY) $@

test:
	@$(NODE_CMD) $(NODE_WRAPPER) $(NODE_BINARY) $@

coverage:
	@$(NODE_CMD) $(NODE_WRAPPER) $(NODE_BINARY) test --coverage

####################################################################################################
# SHIP
####################################################################################################

build:
	@$(NODE_CMD) $(NODE_WRAPPER) $(NODE_BINARY) $@

NETWORK = localhost
MODULE_PATH = \
	ignition/modules/Dev.ts

deploy:
	@$(NODE_CMD) $(NODE_WRAPPER) $(NODE_BINARY) \
		ignition \
		--network $(NETWORK) \
		$@ $(MODULE_PATH)

####################################################################################################
# SCRIPTS
####################################################################################################

account:
	@$(NODE_CMD) $(NODE_WRAPPER) $(NODE_BINARY) \
		run scripts/accounts.ts

trade: deploy
	@$(NODE_CMD) $(NODE_WRAPPER) $(NODE_BINARY) \
		run scripts/$@.ts
