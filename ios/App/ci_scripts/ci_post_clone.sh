#!/bin/bash
set -e

cd "$CI_PRIMARY_REPOSITORY_PATH"

brew install node cocoapods

npm ci

CAPACITOR_BUILD=true npx nuxt generate

npx cap sync ios
