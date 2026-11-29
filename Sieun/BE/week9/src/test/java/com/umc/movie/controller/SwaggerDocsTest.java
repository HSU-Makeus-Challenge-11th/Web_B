package com.umc.movie.controller;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 서버가 만들어 주는 OpenAPI 문서(JSON)를 직접 읽어서,
 * 토큰이 필요한 API에만 자물쇠(security)가 붙어 있는지 확인합니다.
 */
@SpringBootTest
@AutoConfigureMockMvc
class SwaggerDocsTest {

    private static final String BEARER = "bearerAuth";

    @Autowired
    private MockMvc mockMvc;

    @Test
    @DisplayName("토큰이 필요한 API에는 자물쇠가 붙고, 공개 API에는 붙지 않는다")
    void securityIsMarkedOnlyOnProtectedApis() throws Exception {
        String json = mockMvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                // 토큰 필요: 평점 등록/수정/삭제, 내 정보 조회/수정, 즐겨찾기 조회/여부/해제
                .andExpect(jsonPath("$.paths['/ratings'].post.security[0]." + BEARER).exists())
                .andExpect(jsonPath("$.paths['/ratings/{ratingId}'].patch.security[0]." + BEARER).exists())
                .andExpect(jsonPath("$.paths['/ratings/{ratingId}'].delete.security[0]." + BEARER).exists())
                .andExpect(jsonPath("$.paths['/members/me'].get.security[0]." + BEARER).exists())
                .andExpect(jsonPath("$.paths['/members/me'].patch.security[0]." + BEARER).exists())
                .andExpect(jsonPath("$.paths['/favorites'].get.security[0]." + BEARER).exists())
                .andExpect(jsonPath("$.paths['/favorites/{movieId}'].get.security[0]." + BEARER).exists())
                .andExpect(jsonPath("$.paths['/favorites/{movieId}'].delete.security[0]." + BEARER).exists())
                // 공개 API: 유저별 평점 조회, 회원가입, 로그인
                .andExpect(jsonPath("$.paths['/members/{memberId}/ratings'].get.security").doesNotExist())
                .andExpect(jsonPath("$.paths['/members'].post.security").doesNotExist())
                .andExpect(jsonPath("$.paths['/auth/login'].post.security").doesNotExist())
                // 실패 응답도 상태 코드별로 적혀 있는지
                .andExpect(jsonPath("$.paths['/ratings'].post.responses['409'].description").value(org.hamcrest.Matchers.containsString("RATING409_1")))
                .andExpect(jsonPath("$.paths['/ratings/{ratingId}'].patch.responses['403'].description").value(org.hamcrest.Matchers.containsString("RATING403_1")))
                .andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8);

        // 문서 원본을 build 폴더에 남겨 두면, 서버를 켜지 않고도 내용을 확인할 수 있습니다
        Path out = Path.of("build", "api-docs.json");
        Files.createDirectories(out.getParent());
        Files.writeString(out, json, StandardCharsets.UTF_8);
    }
}
