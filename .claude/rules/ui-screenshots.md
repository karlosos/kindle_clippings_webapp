# Screenshots in pull requests

Every pull request that changes how the app looks must have screenshots in its description. This covers layout, styles, visible text, icons, dialogs and new pages or states. Skip them only when nothing visible changes.

Show how each changed screen looks now:

```markdown
## Screenshots

**Import page**

![Import page](./import.png)
```

- Cover each state that changed, for example with and without data. Add a narrow window when the layout adapts to it.
- Use the demo data (`/#/demo`), never real highlights. The repository is public.

## How to

1. Take the screenshots from the branch: run `npx vp build` and `npx vp preview --port 3001`.
2. Save the images outside the repository. Do not commit them.
3. Reference them in the body with relative paths, as above, and upload them with `--attach`. `gh` replaces the paths with the uploaded files:

    ```bash
    gh pr create --title "..." --body-file body.md --attach ./import.png
    ```

    `gh pr edit <number>` takes the same flags. With `--body-file`, paths are relative to the folder of that file.

4. Open the pull request and check that the images show up.

When a later commit changes the look again, update the screenshots too.
