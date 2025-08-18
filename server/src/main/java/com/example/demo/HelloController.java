package com.example.demo;

import java.time.Instant;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController                   // <-- add this
@RequestMapping("/abdi")
public class HelloController {

  @GetMapping("/hello")
  public Map<String, Object> hello() {
    return Map.of(
        "message", "Hello from Spring!",
        "time", Instant.now().toString()
    );
  }
  
}


