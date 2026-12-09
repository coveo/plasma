---
'@coveord/plasma-llms': patch
---

Update the Stepper guidelines for forms in steps

The Stepper guidelines now say to hide Previous on the first step, keep values when going back, validate only the current step, and show errors inside the step since the Stepper has no error state. They also say when to confirm with a notification instead of `Stepper.Completed`: when the steps create something on a Form page, the user leaves the page.
