\# Task 3: Automated Pre-Commit Safety Setup



\## Objective



Set up a local Git pre-commit safety gate that detects hardcoded secrets before they can be committed.



\## Tool Used



\- Gitleaks 8.30.1

\- Git pre-commit hook



\## Implementation



The pre-commit hook runs Gitleaks against staged changes:



&#x20;   gitleaks protect --staged --redact



If a secret is detected, the hook exits with a non-zero status and blocks the commit.



\## Test



A dummy Stripe-style test secret was temporarily placed in a `.env` file:



&#x20;   STRIPE\_SECRET\_KEY=sk\_test\_51ExampleDummySecretForTrainingOnly



The file was staged and a commit was attempted.



Gitleaks detected the secret:



&#x20;   leaks found: 1



The pre-commit hook then rejected the commit:



&#x20;   ERROR: Secret detected. Commit blocked.



The test `.env` file was removed afterward and was not committed.



\## Result



The automated pre-commit safety gate successfully detected the staged secret and prevented the commit from being created.



\## Files



\- `pre-commit` - Repository copy of the pre-commit hook used for the demonstration.

\- `README.md` - Task documentation and verification result.



\## Evidence



The terminal screenshot submitted with this task shows the failed commit attempt and the Gitleaks detection message.

