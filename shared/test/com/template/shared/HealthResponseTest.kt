package com.template.shared

import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json
import kotlin.test.Test
import kotlin.test.assertEquals

class HealthResponseTest {
    @Test
    fun `serializes and deserializes health response`() {
        val original =
            HealthResponse(
                status = "UP",
                service = "server",
                timestamp = "2026-11-29T00:00:00Z",
            )

        val encoded = Json.encodeToString(original)
        val decoded = Json.decodeFromString<HealthResponse>(encoded)

        assertEquals(original, decoded)
    }
}
