#!/usr/bin/env node

const path = require('path');

// Import and initialize database
require(path.join(__dirname, '../src/lib/init-db.ts'));
