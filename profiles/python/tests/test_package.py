import replace_project_name


def test_package_is_installed_and_knows_its_version() -> None:
    assert replace_project_name.__version__ == "0.0.0"
