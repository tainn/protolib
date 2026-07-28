alias f := fix
alias u := upgrade

# command list
default:
    @just --list --unsorted

# deno lint && fmt && check
fix:
    deno lint --fix src
    deno fmt src
    deno check src

# deno lib upgrade
upgrade:
    deno update --latest
    rm -rf vendor
    deno install
