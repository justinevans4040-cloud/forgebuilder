# Microsoft Store submission notes — AI / ML (category id `ai-ml`)

Publisher: **ForgeFront Systems**. Commercial display name is not locked; listing copy may say “AI / ML”.

`canRelease` stays **false** until Justin fills Partner Center identity, age ratings, live privacy URL, and approves final art. Engineering must not clear `packaging.blockedUntilResolved` until those are real.

## Engineering (in repo)

- Icons: `assets/icons/app.ico` is a real ICO (crimson mark). **Not** final Store art. `finalStoreIcons` remains a blocker until Justin approves replacement art.
- electron-builder `win.target` includes **nsis** and **appx**.
- Identity still contains `Placeholder` → packaging gate hard-fails (`packageIdentityNameMustNotContainPlaceholder`).
- Privacy policy draft URL (not live until Justin publishes): `https://forgefrontsystems.com/privacy`
- Age ratings: questionnaire notes below. Answers are Justin-owned.

## Justin-owned (cannot fake)

1. Partner Center identity / publisher CN (replace Placeholder identity).
2. Age ratings questionnaire answers in Partner Center.
3. Final art approval (replace `app.ico` + Store assets).
4. Listing copy paste (separate Partner Center fields).
5. Live privacy policy URL.

## Age ratings questionnaire notes

Use these as starting notes only. Justin submits the real answers.

- App category: Education / reference (learning).
- User-generated content: no public posting in v1 (local learner progress only).
- Chat / social: none.
- Location: not required.
- Unrestricted internet: yes (loads lesson content locally; TF launch is a local protocol).
- Third-party accounts: none in v1.
- In-app purchases: none this track (explicit non-goal).
- Gambling / violence / adult content: none.
- Data collected: local progress + locale on device. No cloud account in v1.

## Privacy policy artifact (draft)

Publish a real page before clearing `privacyPolicyUrl`. Minimum sections:

- Who we are: ForgeFront Systems
- What the app stores locally: lesson progress, locale, optional reflection text
- What we do not collect in v1: account email, payment data, contacts
- Terminal Forge: separate app; launch uses a signed one-time token; evidence returns to this app
- Contact: Justin Evans / ForgeFront Systems

## Pack smoke (not Partner Center upload)

```bash
cd examples/ai-ml
npm run pack:win:smoke
```

Produces an unpacked Windows dir under `release/`. AppX/MSIX signed upload is Justin + Partner Center.
