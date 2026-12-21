#!/usr/bin/env sh
# ------------------------------------------------------------------------------
#+ Authors: 	Ran# <ran.hash@proton.me>
#+ Created: 	2026/12/21 08:04:11.159804
#+ Revised: 	2026/12/21 08:04:11.159804
# ------------------------------------------------------------------------------

# Publishes public/ of a commit (default: HEAD) to Codeberg's `pages` branch.
#
# Codeberg Pages serves a branch root as-is, and Codeberg's hosted Actions
# runners never pick up this repo's jobs, so the branch is written from here:
# public/ becomes the root, CNAME becomes `.domains` (Codeberg's custom-domain
# file), and the result is one signed commit force-pushed to `pages`. Built
# with git plumbing and a throwaway index, so the working tree is untouched.
#
# Usage: tools/publish-codeberg-pages.sh [<commit>]   (run from the repo)
set -eu

rev=${1:-HEAD}
remote=codeberg
index=$(mktemp)
trap 'rm -f "$index"' EXIT

GIT_INDEX_FILE=$index git read-tree "$rev:public"
cname=$(git rev-parse "$rev:public/CNAME")
GIT_INDEX_FILE=$index git update-index --force-remove CNAME
GIT_INDEX_FILE=$index git update-index --add --cacheinfo "100644,$cname,.domains"
tree=$(GIT_INDEX_FILE=$index git write-tree)

commit=$(git commit-tree -S "$tree" -m "deploy: publish public/ of $(git rev-parse --short "$rev") to pages branch")
git push --force "$remote" "$commit:refs/heads/pages"
echo "pages -> $commit (public/ of $rev)"
