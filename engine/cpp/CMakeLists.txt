cmake_minimum_required(VERSION 3.20)
project(kiilonova_lob CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
if(NOT CMAKE_BUILD_TYPE)
  set(CMAKE_BUILD_TYPE Release)
endif()

option(KX_SANITIZE "Build with AddressSanitizer + UBSan" OFF)
add_compile_options(-Wall -Wextra -Wpedantic -Wconversion -Wshadow)
if(KX_SANITIZE)
  add_compile_options(-fsanitize=address,undefined -fno-omit-frame-pointer)
  add_link_options(-fsanitize=address,undefined)
endif()

add_library(kx_lob src/order_book.cpp)
target_include_directories(kx_lob PUBLIC include)

add_executable(kx_bench src/bench.cpp)
target_link_libraries(kx_bench PRIVATE kx_lob)
add_executable(kx_replay src/replay.cpp)
target_link_libraries(kx_replay PRIVATE kx_lob)

enable_testing()
add_executable(test_order_book tests/test_order_book.cpp)
target_link_libraries(test_order_book PRIVATE kx_lob)
add_test(NAME order_book COMMAND test_order_book)
add_test(NAME replay_sample COMMAND kx_replay ${CMAKE_CURRENT_SOURCE_DIR}/data/sample_events.csv)
