#[cfg(feature = "types")]
extern crate self as webcrawl_core;

pub mod crawler;
pub mod html;
pub mod main_content;
#[cfg(feature = "napi")]
pub mod napi_exports;
pub mod parsers;
#[cfg(feature = "telemetry")]
pub mod telemetry;
#[cfg(feature = "types")]
pub mod types;
pub mod xml;
