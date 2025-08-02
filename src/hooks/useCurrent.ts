"use client";

import { useEffect } from "react";
import { useClearSessionCookie, useGetProfile } from ".";
import { useAuth } from "./useAuth";

export function useCurrent() {
	const { isAuthenticated, exit } = useAuth();

	const { profile, isLoadingProfile, error } = useGetProfile();
	const { clearCookie } = useClearSessionCookie();

	useEffect(() => {
		if (error) {
			if (isAuthenticated) {
				clearCookie();
			}
			exit();
		}
	}, [error, isAuthenticated, exit, clearCookie]);

	return {
		profile,
		isLoadingProfile,
	};
}
