import { useColors } from '@/constants/theme';
import { Filter } from '@/src/utils/Search';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export function DropDown(
    {
        header = "",
        items = {},
        onUpdate = (name = "") => { },
        placeholderText = "Select an Option",
    }
) {
    const theme = useColors();
    const style = useMemo(() => createStyle(theme), [theme]);

    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(placeholderText);
    const [data, setData] = useState(items);

    const onSearch = (text) => {
        const searchedData = Filter(items, text)
        setData(searchedData)
    }
    useEffect(() => {
        const text = items.find(item => item.name === selected);
        setSelected(text?.name || placeholderText);
    }, [items])
    return (
        <View style={style.container}>
            <Text style={style.header}>{header}</Text>
            <TouchableOpacity onPress={() => {
                setOpen(!open)
                onSearch('')
            }
            } style={style.selector}>
                <Text style={style.selectedText}>{selected}</Text>
                <Ionicons name={open ? 'caret-up-outline' : 'caret-down-outline'} style={style.caret} />
            </TouchableOpacity>

            {open && (
                <View style={style.dropDown}>
                    <TextInput
                        style={style.searchBar}
                        placeholder="Search"
                        onChangeText={(text) => {
                            onSearch(text)
                        }}
                    />
                    {items.length > 0 && (
                        <FlatList
                            data={data}
                            keyExtractor={(item) => item.name}
                            scrollEnabled={true}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={style.item}
                                    onPress={() => {
                                        onUpdate(item.name);
                                        setSelected(item.name);
                                        setOpen(false);
                                    }}
                                >
                                    <Text style={style.itemText}>{item.name}</Text>
                                </TouchableOpacity>
                            )}
                        />
                    ) || (
                            <Text style={style.selectedText}>Nothing...</Text>
                        )
                    }
                </View>
            )}
        </View>
    )
}

const createStyle = (theme) => StyleSheet.create({
    container: {
        backgroundColor: '#1c1c1c',
        alignSelf: 'center',
        borderRadius: 10,
        borderColor: '#3a3a3a',
        borderWidth: 2,
        justifyContent: 'center',
        width: '100%',
        height: 60,
        marginBottom: 25,
    },
    selector: {
        width: '100%',
        height: '100%',
    },
    selectedText: {
        color: '#ffffff5b',
        fontSize: 18,
        marginLeft: 20,
        marginTop: 15,
    },
    caret: {
        color: '#ffffff5b',
        position: 'absolute',
        right: 20,
        top: 15,
        fontSize: 25,
    },
    header: {
        color: '#fff',
        position: 'absolute',
        marginBottom: 100,
        fontWeight: '600',
        fontSize: 16,
    },
    dropDown: {
        width: '100%',
        height: 200,
        borderRadius: 10,
        paddingBottom: 10,
        borderColor: '#3a3a3a',
        borderWidth: 2,
        backgroundColor: '#1c1c1c',
        alignSelf: 'center',
        position: 'absolute',
        zIndex: 10,
        top: 70,
    },
    searchBar: {
        width: '90%',
        height: 50,
        borderRadius: 10,
        borderWidth: 0.5,
        borderColor: '#3a3a3a',
        color: '#fff',
        alignSelf: 'center',
        padding: 10,
        marginTop: 15,
        marginBottom: 15,
    },
    item: {
        width: '80%',
        height: 40,
        borderBottomWidth: 0.2,
        borderBottomColor: '#8e8e8e',
        marginTop: 5,
        marginBottom: 5,
        alignSelf: 'center'
    },
    itemText: {
        fontSize: 17,
        color: '#fff',
        fontWeight: 'condensedBold',
        alignSelf: 'left'
    }
})