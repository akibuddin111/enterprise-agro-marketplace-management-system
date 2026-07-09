package com.krishisheba.product.dto;

import jakarta.validation.constraints.NotBlank;

public record ProductMediaRequest(
        Long productId,
        Long variantId,
        @NotBlank String mediaType,
        String mediaUrl,
        String fileUrl,
        Boolean primaryMedia,
        Integer sortOrder,
        String status) {
}
