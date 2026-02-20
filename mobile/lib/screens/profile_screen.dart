import 'package:flutter/material.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return ListView(
      children: [
        const UserAccountsDrawerHeader(
          accountName: Text('Пользователь'),
          accountEmail: Text('user@movieswipe.com'),
          decoration: BoxDecoration(color: Color(0xFF15171A)),
          currentAccountPicture: CircleAvatar(
            backgroundColor: Color(0xFF2ECC71),
            child: Icon(Icons.person, color: Colors.white),
          ),
        ),
        ListTile(
          leading: const Icon(Icons.language),
          title: const Text('Язык'),
          trailing: const Text('Русский'),
          onTap: () {},
        ),
        ListTile(
          leading: const Icon(Icons.dark_mode),
          title: const Text('Темная тема'),
          trailing: Switch(
            activeColor: const Color(0xFF2ECC71),
            value: true,
            onChanged: (_) {},
          ),
        ),
        ListTile(
          leading: const Icon(Icons.info),
          title: const Text('О приложении'),
          onTap: () {
            showAboutDialog(
              context: context,
              applicationName: 'MovieSwipe',
              applicationVersion: '1.0.0',
            );
          },
        ),
      ],
    );
  }
}
