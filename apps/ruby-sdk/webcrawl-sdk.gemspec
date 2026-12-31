# frozen_string_literal: true

require_relative "lib/webcrawl/version"

Gem::Specification.new do |spec|
  spec.name = "webcrawl-sdk"
  spec.version = Webcrawl::VERSION
  spec.authors = ["Webcrawl"]
  spec.email = ["hello@webcrawl.dev"]

  spec.summary = "Ruby SDK for Webcrawl, the knowledge infrastructure to make your agents smarter."
  spec.description = "A type-safe Ruby client for the Webcrawl v2 API. " \
                     "Search, scrape, parse, crawl, map and interact with the web, " \
                     "run batch scrapes, run Agent and Monitor jobs, " \
                     "and use Webcrawl Alexandria data providers through Agent runs."
  spec.homepage = "https://github.com/mendableai/webcrawl"
  spec.license = "MIT"
  spec.required_ruby_version = ">= 3.0.0"

  spec.metadata["homepage_uri"] = spec.homepage
  spec.metadata["source_code_uri"] = "https://github.com/mendableai/webcrawl/tree/main/apps/ruby-sdk"
  spec.metadata["changelog_uri"] = "https://github.com/mendableai/webcrawl/releases"
  spec.metadata["rubygems_mfa_required"] = "true"

  spec.files = Dir["lib/**/*.rb", "LICENSE", "README.md"]
  spec.require_paths = ["lib"]
end
