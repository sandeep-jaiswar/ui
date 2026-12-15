# Security policy

## Supported versions

Security fixes are released for the latest published minor version.

| Version | Supported |
| ------- | --------- |
| 1.x     | Yes       |
| < 1.0   | No        |

## Reporting a vulnerability

Please do not open a public GitHub issue for security problems.

Email **jaiswarsandeep119@gmail.com** with:

- A description of the issue and its impact
- Steps or a minimal example to reproduce it
- The affected version

You can expect an acknowledgement within 5 business days. Confirmed issues are fixed in a patch release, and you will be credited in the changelog unless you prefer otherwise.

## Scope

This library renders UI only. It does not perform network requests, read cookies or storage, or evaluate strings as code. Reports about how a consuming application uses the components (for example, passing untrusted HTML to a `ReactNode` prop) are welcome but are usually out of scope.
