NODE_WRAPPER = bunx
NODE_BINARY = hardhat

build:
	@$(NODE_WRAPPER) $(NODE_BINARY) $@

test:
	@$(NODE_WRAPPER) $(NODE_BINARY) $@

coverage:
	@$(NODE_WRAPPER) $(NODE_BINARY) test --coverage

.PHONY: build test coverage

# start development environment (anvil like in foundry)
node:
	@$(NODE_WRAPPER) $(NODE_BINARY) $@

MODULE_PATH = ignition/modules/Token.ts
NETWORK = localhost
deploy:
	@$(NODE_WRAPPER) $(NODE_BINARY) ignition $@ $(MODULE_PATH) --network $(NETWORK)
