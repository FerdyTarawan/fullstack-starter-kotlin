package com.template.server

import com.template.shared.HealthResponse
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController
import java.time.Instant

@RestController
@RequestMapping("/api")
class HealthController {
    @GetMapping("/health")
    fun health(): HealthResponse =
        HealthResponse(
            status = "UP",
            service = "server",
            timestamp = Instant.now().toString(),
        )
}
