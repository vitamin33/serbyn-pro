These are the settings values that the two upstream repos show, copied as they appear there.

statusline-settings.json
  The two entries that claude-code-statusline/install.sh writes into ~/.claude/settings.json
  (see its README, section "Install"). You do not need to paste them if you run install.sh.
  Merge them into your settings.json by hand only if you do not want to run the installer.

proof-of-green-warn.json
  The value the proof-of-green README pipes into:
  claude plugin configure proof-of-green@proof-of-green --values-stdin
  Switches the plugin from observe to warn.

proof-of-green-observe.json
  The same command with "observe" (docs/INSTALL.md, "Back to observe").
