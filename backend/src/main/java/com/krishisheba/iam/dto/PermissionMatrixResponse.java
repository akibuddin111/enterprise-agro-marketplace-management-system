package com.krishisheba.iam.dto;

import java.util.List;

public record PermissionMatrixResponse(
        String moduleName,
        String permissionCode,
        List<String> roleCoverage) {
}
