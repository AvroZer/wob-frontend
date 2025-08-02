"use client";

import { HeadingDescription, Tabs } from "@/components/ui";
import { ChangePasswordForm } from "./account/ChangePasswordForm";
import { ChangeColorForm } from "./appearance/ChangeColorForm";
import { ChangeThemeForm } from "./appearance/ChangeThemeForm";
import { ChangeAvatarForm } from "./profile/ChangeAvatarForm";
import { ChangeUserInfoForm } from "./profile/ChangeUserInfoForm";
import { SessionList } from "./sessions/SessionList";

export function UserSettings() {
	return (
		<div>
			<HeadingDescription
				size="lg"
				title="Настройки"
				description="Здесь вы можете изменить ваши настройки"
			/>
			<Tabs className="mt-4" aria-label="Recipe App">
				<Tabs.List>
					<Tabs.Tab className="cursor-pointer" id="profile">
						Профиль
					</Tabs.Tab>
					<Tabs.Tab className="cursor-pointer" id="account">
						Аккаунт
					</Tabs.Tab>
					<Tabs.Tab className="cursor-pointer" id="appearance">
						Внешний вид
					</Tabs.Tab>
					<Tabs.Tab className="cursor-pointer" id="sessions">
						Сессии
					</Tabs.Tab>
				</Tabs.List>
				<Tabs.Panel id="profile">
					<ChangeAvatarForm />
					<ChangeUserInfoForm />
				</Tabs.Panel>
				<Tabs.Panel id="account">
					<div className="mt-5 space-y-6">
						<HeadingDescription
							title="Настройки аккаунта"
							description="Управляйте настройками вашего аккаунта"
						/>
						<ChangePasswordForm />
					</div>
				</Tabs.Panel>
				<Tabs.Panel id="appearance">
					<div className="mt-5 space-y-6">
						<HeadingDescription
							title="Внешний вид"
							description="Настройте внешний вид интерфейса сайта по своем вкусу. Выберите тему, которые сделают ваше взаимодействие более комфортным"
						/>
						<ChangeThemeForm />
						<ChangeColorForm />
					</div>
				</Tabs.Panel>
				<Tabs.Panel id="sessions">
					<SessionList />
				</Tabs.Panel>
			</Tabs>
		</div>
	);
}
