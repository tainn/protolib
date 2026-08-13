alias u := upgrade
alias f := fix

# command list
default:
    @just --list --unsorted

# deno lib upgrade
upgrade:
    deno update --latest
    rm -rf vendor
    deno install

# deno lint && fmt && check
fix:
    deno lint --fix src
    deno fmt src
    deno check src
