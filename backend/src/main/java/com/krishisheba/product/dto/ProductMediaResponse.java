package com.krishisheba.product.dto;

import java.time.LocalDateTime;

public record ProductMediaResponse(
        Long id,
        Long productId,
        Long variantId,
        String mediaType,
        String mediaUrl,
        String fileUrl,
        Boolean primaryMedia,
        Integer sortOrder,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
