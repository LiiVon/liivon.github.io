---
title: 'Understanding CMake'
description: 'Targets, properties and visibility — notes on reading a CMake build instead of fighting it.'
date: 2026-09-30
category: 'C++'
tags: ['C++', 'Build Systems']
readingTime: '8 min'
draft: false
---

## Targets, not commands

CMake describes a build as a graph of **targets**. Each target carries its own properties, and dependencies between targets are expressed through *visibility* specifiers. Reading a `CMakeLists.txt` as a graph — what is the target, what does it carry, what does it pass on — removes most of the mystery.

A target holds sources, include directories, compile features and linked libraries. Global variables like `CMAKE_CXX_FLAGS` still work, but they bypass the graph: everything downstream receives the flag whether it asked for it or not.

> Build systems reward reading over fighting. A clean target graph is easier to reason about than a long list of global compiler flags.

## A minimal target

```cpp
#include <iostream>

int main() {
  std::cout << "hello from a cmake target\n";
  return 0;
}
```

```cmake
cmake_minimum_required(VERSION 3.16)
project(app LANGUAGES CXX)

add_executable(app main.cpp)

# PUBLIC means consumers also get these flags.
target_compile_features(app PUBLIC cxx_std_17)
```

Configure and build from the command line:

```bash
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --parallel
./build/app
```

The configure step reads the build description and generates files for a concrete generator; the build step only compiles and links. Keeping the two separate is why keeping the build tree outside the source tree costs nothing.

![CMake configure-build flow](/images/build-flow.svg)

## Visibility

The three specifiers decide what flows to consumers:

- PUBLIC: propagates to consumers.
- PRIVATE: stays internal to the target.
- INTERFACE: headers only, no implementation.

| Specifier | Propagates to consumers | Carries usage requirements |
| --------- | ----------------------- | ------------------------- |
| PUBLIC    | Yes                     | Yes                       |
| PRIVATE   | No                      | No                        |
| INTERFACE | Yes                     | Yes, no build             |

```mermaid
graph TD
    A[CMakeLists.txt] --> B[configure]
    B --> C[generate build files]
    C --> D[build]
    D --> E[install]
```

## Habits that hold up

Default to PRIVATE and widen only when a consumer genuinely needs the requirement: every PUBLIC entry is a promise the rest of the build has to live with. Reach for `target_*` commands over directory-level ones — a property attached to a target can be reasoned about locally, while one set globally has to be traced through every consumer.

That is roughly all there is to it: targets carry properties, visibility decides propagation, and everything else is bookkeeping.
