import { View, Text, StyleSheet } from 'react-native';

type Props = {
    title: string;
    body: string;
};

export default function PostCard({ title, body }: Props) {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.body}>{body}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#ffffff',
        marginHorizontal: 12,
        marginVertical: 8,
        padding: 16,
        borderRadius: 14,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 6,
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: '#f2937',
        marginBottom: 6,
    },
    body: {
        fontSize: 14,
        color: '#34383cff',
        lineHeight: 20,
    },
});
