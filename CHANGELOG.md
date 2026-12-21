# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.0.3] - 2026-12-20

### Changed

- Update minahasa dependencies to v0.0.15

### Changed

- The repository example uses the global Minahasa CLI by default. The plugin continues to use the project's core through its existing peer dependency.

## [0.0.2] - 2026-12-20

### Changed

- Support Minahasa 0.0.14 while retaining the previous peer range. Update the minimal example for the separate CLI.

## [0.0.1] - 2026-12-19

### Changed

- Add support for Minahasa 0.0.13 and retain support for core 0.0.11. The proxy can run on a single application or on a host from `@minahasa.js/virtual-host`.

## [0.0.0] - 2026-12-17

### Added

- Export `proxy()` and `ProxyOptions` as middleware for Minahasa.js v0.0.10. The plugin carries over the built-in HTTP and HTTPS streaming proxy, including path rewrites, filters, upstream connection pooling, and opt-in WebSocket forwarding.
